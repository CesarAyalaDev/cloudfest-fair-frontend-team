const path = require('path');

module.exports = {
  entry: {
    dashboard: './src/dashboard/index.js',
    vulnerabilities: './src/vulnerabilities/index.js',
    settings: './src/settings/index.js',
    debug: './src/debug/index.js',
  },
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: '[name].bundle.js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.(ts|tsx|js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              '@babel/preset-env',
              ['@babel/preset-react', { runtime: 'automatic' }],
              '@babel/preset-typescript',
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.jsx', '.js'],
  },
  externals: {
    jquery: 'jQuery',
  },
  performance: {
    hints: false,
  },
  devtool: 'source-map',
};
