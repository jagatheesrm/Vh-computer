<?php

namespace App\Filament\Resources\Categories\Schemas;

use Filament\Schemas\Schema;
use App\Models\Category; // Import Model
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Toggle;
use Filament\Forms\Components\Select;
use Filament\Forms\Set;
use Illuminate\Support\Str;

class CategoryForm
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
                    ->unique(ignoreRecord: true),
                Select::make('parent_id')
                    ->label('Parent Category')
                    ->options(fn ($record) => Category::getHierarchy($record?->id))
                    ->searchable()
                    ->preload() // Not strictly needed with options but good practice
                    ->nullable(),
                TextInput::make('sort_order')
                    ->numeric()
                    ->default(0),
                TextInput::make('level')
                    ->disabled()
                    ->dehydrated(false)
                    ->helperText('Auto-assigned based on parent hierarchy'),
                FileUpload::make('image')
    ->image()
    ->disk('public')          // ✅ IMPORTANT
    ->directory('categories') // storage/app/public/categories
    ->visibility('public'),
                Toggle::make('is_active')
                    ->default(true),
            ]);
    }
}
