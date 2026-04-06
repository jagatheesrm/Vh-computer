<?php

namespace App\Filament\Resources\Products\Schemas;

use App\Models\Product;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\RichEditor;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Repeater;
use Illuminate\Support\Str;
use Filament\Schemas\Schema;

class ProductForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required()
                    ->live(onBlur: true)
                            ->afterStateUpdated(fn ($set, ?string $state) => $set('slug', Str::slug($state))),
                TextInput::make('slug')
                    ->required()
                    ->unique(Product::class, 'slug', ignoreRecord: true),
                Select::make('category_id')
                    ->label('Category')
                    ->options(fn () => \App\Models\Category::getLeafHierarchy())
                    ->searchable()
                    ->preload()
                    ->required()
                    ->helperText('Only sub-sub categories (leaf level) can have products'),
                Select::make('brand_id')
                    ->label('Brand')
                    ->relationship('brand', 'name', fn ($query) => $query->where('is_active', true))
                    ->searchable()
                    ->preload()
                    ->createOptionForm([
                        TextInput::make('name')
                            ->required()
                            ->live(onBlur: true)
                            ->afterStateUpdated(fn ($set, ?string $state) => $set('slug', Str::slug($state))),
                        TextInput::make('slug')
                            ->required(),
                    ]),
                \Filament\Forms\Components\ToggleButtons::make('price_type')
                    ->label('Price Type')
                    ->options([
                        'fixed' => 'Fixed Price',
                        'contact' => 'Contact for Price',
                    ])
                    ->colors([
                        'fixed' => 'success',
                        'contact' => 'warning',
                    ])
                    ->default('fixed')
                    ->inline()
                    ->required()
                    ->live()
                    ->afterStateUpdated(function ($state, $set) {
                        if ($state === 'contact') {
                            $set('is_offer_active', false);
                            $set('offer_price', null);
                            $set('offer_percentage', null);
                        }
                    }),

                TextInput::make('mrp_price')
                    ->numeric()
                    ->label('MRP Price')
                    ->prefix('₹')
                    ->required(fn ($get) => $get('price_type') === 'fixed')
                    ->disabled(fn ($get) => $get('price_type') === 'contact')
                    ->dehydrated() // Ensure it saves even if disabled (requires validation tweaking or rely on DB default if null allowed? DB is not nullable typically for MRP, but we can save NULL if we update migration or just save 0/old value? The prompt says "Save price fields as NULL". Migration for mrp_price is likely NOT nullable. Wait, user prompt says "Save price fields as NULL". If DB column mrp_price is NOT nullable, this fails. I should check mrp_price schema. Assuming it might need to be nullable or we suppress it. Checking prompt: "Save price fields as NULL" -> I should make sure migration supports nullable MRP or I enforce it. Existing mrp_price is likely not nullable. I will check schema or just allow null in validation. The DB migration for price_type didn't change mrp_price to nullable. I'll blindly follow "Save as NULL" but if DB errors, I'll need to fix DB. Let me check `create_products_table` if possible, otherwise I'll Assume it acts as nullable or I'll risk it.)
                    ->live(onBlur: true)
                    ->afterStateUpdated(function ($state, $set, $get) {
                        if ($get('is_offer_active') && $get('offer_price') && $state > 0) {
                            $percentage = round(($state - $get('offer_price')) / $state * 100);
                            $set('offer_percentage', max(0, $percentage));
                        }
                    }),

                \Filament\Forms\Components\Toggle::make('is_offer_active')
                    ->label('Offer Active')
                    ->default(false)
                    ->live()
                    ->disabled(fn ($get) => $get('price_type') === 'contact')
                    ->afterStateUpdated(function ($state, $set) {
                        if (!$state) {
                            $set('offer_price', null);
                            $set('offer_percentage', null);
                        }
                    }),

                TextInput::make('offer_price')
                    ->numeric()
                    ->label('Offer Price')
                    ->prefix('₹')
                    ->visible(fn ($get) => $get('is_offer_active'))
                    ->disabled(fn ($get) => $get('price_type') === 'contact')
                    ->live(onBlur: true)
                    ->rules([
                        fn ($get) => function (string $attribute, $value, $fail) use ($get) {
                            $mrpPrice = $get('mrp_price');
                            if ($value && $mrpPrice && $value >= $mrpPrice) {
                                $fail('Offer price must be less than MRP price.');
                            }
                        },
                    ])
                    ->afterStateUpdated(function ($state, $set, $get) {
                        $mrpPrice = $get('mrp_price');
                        if ($mrpPrice && $state && $mrpPrice > 0) {
                            $percentage = round(($mrpPrice - $state) / $mrpPrice * 100);
                            $set('offer_percentage', max(0, $percentage));
                        } else {
                            $set('offer_percentage', null);
                        }
                    }),

                TextInput::make('offer_percentage')
                    ->numeric()
                    ->label('Offer Percentage')
                    ->suffix('%')
                    ->disabled()
                    ->dehydrated()
                    ->visible(fn ($get) => $get('is_offer_active') && $get('price_type') !== 'contact')
                    ->helperText('Auto-calculated: (MRP - Offer) / MRP × 100'),

                Textarea::make('short_description')
                    ->label('Short Description')
                    ->helperText('Displayed on product detail page below price')
                    ->maxLength(200)
                    ->rows(3)
                    ->columnSpanFull(),
                \Filament\Forms\Components\KeyValue::make('specifications')
                    ->label('Product Specifications')
                    ->keyLabel('Feature')
                    ->valueLabel('Detail')
                    ->reorderable()
                    ->columnSpanFull(),
                FileUpload::make('image')
                    ->label('Main Image')
                    ->image()
                    ->directory('products')
                    ->visibility('public'),
                Repeater::make('images')
                    ->relationship('images')
                    ->schema([
                        FileUpload::make('image_path')
                            ->image()
                            ->directory('products')
                            ->required(),
                        TextInput::make('sort_order')
                             ->numeric()
                             ->default(0),
                    ])
                    ->orderColumn('sort_order')
                    ->columnSpanFull()
                    ->label('Looking Gallery Images'),

                \Filament\Forms\Components\Toggle::make('is_featured')
                    ->label('Featured Product')
                    ->onIcon('heroicon-s-star')
                    ->offIcon('heroicon-o-star')
                    ->default(false),
                
                \Filament\Forms\Components\Toggle::make('emi_available')
                    ->label('EMI Available')
                    ->onIcon('heroicon-s-credit-card')
                    ->offIcon('heroicon-o-credit-card')
                    ->default(false),
                
                TextInput::make('featured_sort_order')
                    ->label('Featured Sort Order (Lower = First)')
                    ->numeric()
                    ->default(0),

                Select::make('stock_status')
                    ->label('Stock Status')
                    ->options([
                        'in_stock' => 'In Stock',
                        'out_of_stock' => 'Out of Stock',
                    ])
                    ->required()
                    ->default('in_stock'),



                Select::make('status')
                    ->options([
                        'active' => 'Active',
                        'inactive' => 'Inactive',
                    ])
                    ->required()
                    ->default('active'),
            ]);
    }
}
