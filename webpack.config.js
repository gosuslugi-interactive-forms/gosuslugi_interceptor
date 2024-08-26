
const GenerateJsonFromJsPlugin = require('generate-json-from-js-webpack-plugin');
const CopyPlugin               = require('copy-webpack-plugin');
const path                     = require('path');


const paths = new function ()
{
	this.build  = path.resolve(__dirname, 'build');
	this.source = path.resolve(__dirname, 'src');

	this.response = path.resolve(this.source, 'response.json');
	this.manifest = path.resolve(this.source, 'manifest.cjs');
	this.main     = path.resolve(this.source, 'main.ts');
};

module.exports = {
	plugins: [
		new GenerateJsonFromJsPlugin({
			filename: 'manifest.json',
			path: paths.manifest
		}),

		new CopyPlugin({
			patterns: [
				{ from: paths.response }
			],
		}),
	],

	resolve: {
		extensions: [ '.js', '.ts' ]
	},

	module: {
		rules: [
			{
				test: /\.ts$/,
				use: 'ts-loader'
			}
		]
	},

	optimization: {
		minimize: false
	},

	output: {
		path: paths.build,
		filename: '[name].js'
	},

	entry: {
		bundle: paths.main
	},

	devtool: 'inline-source-map',
	mode: 'development'
};
