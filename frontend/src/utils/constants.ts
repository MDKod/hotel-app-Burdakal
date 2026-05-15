export const SORT_OPTIONS = [
	{ label: 'En ucuz', value: 'price-asc' },
	{ label: 'En pahalı', value: 'price-desc' },
	{ label: 'En yüksek puanlı', value: 'rating-desc' },
	{ label: 'En düşük puanlı', value: 'rating-asc' },
];

export const INITIAL_VALUES = {
	name: '',
	location: '',
	address: '',
	description: '',
	amenities: '',
	rating: 0,
	price_per_night: 0,
	availability: false,
};

export const INPUT_FİELDS = [
	{
		label: 'Adı',
		name: 'name',
		type: 'text',
		placeholder: 'örnek:Seaside Villa',
	},
	{
		label: 'Konum',
		name: 'location',
		type: 'text',
		placeholder: 'örnek:Antalya',
	},
	{
		label: 'Adres',
		name: 'address',
		type: 'text',
		placeholder: 'örnek:İnci Mahallesi',
	},
	{
		label: 'Açıklama',
		name: 'description',
		type: 'text',
		placeholder: 'örnek:Bu villa ferah bir bahçeye sahip',
	},
	{
		label: 'Özellikler',
		name: 'amenities',
		type: 'text',
		placeholder: 'örnek:Bahçe, Havuz, Barbekü alanı',
	},
	{
		label: 'Puan',
		name: 'rating',
		type: 'number',
		placeholder: 'örnek:4.5',
	},
	{
		label: 'Fiyat',
		name: 'price_per_night',
		type: 'number',
		placeholder: 'örnek:3000',
	},
	{
		label: 'Mevcutluk',
		name: 'availability',
		type: 'checkbox',
	},
];
