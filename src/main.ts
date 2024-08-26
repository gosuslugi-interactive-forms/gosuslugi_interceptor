
function check (details: chrome.webRequest.WebRequestBodyDetails): Partial<chrome.webRequest.WebRedirectionResponseDetails> | void
{
	if (! details.requestBody)
	{
		return;
	}

	const raw = details.requestBody.raw;

	if (! raw)
	{
		return;
	}

	const bytes = raw[0].bytes;

	if (! bytes)
	{
		return;
	}

	const array_buffer = new Uint8Array(bytes);

	const decoder = new TextDecoder('UTF-8');
	const decode  = decoder.decode(array_buffer);
	const json    = JSON.parse(decode);

	if (typeof json.filter === 'object')
	{
		return;
	}

	return {
		redirectUrl: chrome.extension.getURL('response.json')
	};
}

chrome.webRequest.onBeforeRequest.addListener(
	check,
	{
		urls: [ 'https://www.gosuslugi.ru/api/nsi/v1/dictionary/nsi_trp_pollutants_v2' ]
	},
	[
		'requestBody',
		'blocking'
	]
);
