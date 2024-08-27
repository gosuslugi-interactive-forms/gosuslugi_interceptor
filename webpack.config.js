
const GenerateJsonFromJsPlugin = require('generate-json-from-js-webpack-plugin');
const CopyPlugin               = require('copy-webpack-plugin');
const webpack                  = require('webpack');
const path                     = require('path');


const folders = {
	build  : path.resolve(__dirname, 'build'),
	source : path.resolve(__dirname, 'src'),
};

const files = {
	response : path.resolve(folders.source, 'response.json'),
	manifest : path.resolve(folders.source, 'manifest.cjs'),
	main     : path.resolve(folders.source, 'main.ts'),
};

/** @type { webpack.Configuration } */
module.exports = {
	plugins: [
		new GenerateJsonFromJsPlugin({
			filename: 'manifest.json',
			path: files.manifest
		}),

		new CopyPlugin({
			patterns: [
				{ from: files.response }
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
		path: folders.build,
		filename: '[name].js'
	},

	entry: {
		bundle: files.main
	},

	devtool: 'inline-source-map',
	mode: 'development'
};
