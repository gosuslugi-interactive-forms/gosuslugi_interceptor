
/** @type { chrome.runtime.Manifest } */
module.exports = {
	name        : 'gosuslugi_interceptor',
	description : 'Блокирует общие запросы с целью повышения скорости',

	version : '1.0.0',
	icons   : {},

	manifest_version: 2,
	browser_action: {
		default_title: 'gosuslugi_interceptor'
	},

	web_accessible_resources: [
		'response.json',
	],

	permissions: [
		'webRequestBlocking',
		'webRequest',

		'https://www.gosuslugi.ru/api/nsi/v1/dictionary/nsi_trp_pollutants_v2',
	],

	background: {
		scripts: [
			'bundle.js'
		]
	},
};
