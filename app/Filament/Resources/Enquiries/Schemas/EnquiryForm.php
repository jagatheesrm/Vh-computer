<?php

namespace App\Filament\Resources\Enquiries\Schemas;

use Filament\Schemas\Schema;
use Filament\Forms\Components\TextInput;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\Select;

class EnquiryForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                TextInput::make('name')
                    ->required(),
                TextInput::make('phone')
                    ->required(),
                TextInput::make('email')
                    ->email(),
                Textarea::make('message')
                    ->required()
                    ->columnSpanFull(),
                Select::make('product_id')
                    ->relationship('product', 'name'),
                Select::make('status')
                    ->options([
                        'new' => 'New',
                        'replied' => 'Replied',
                    ])
                    ->default('new')
                    ->required(),
            ]);
    }
}
