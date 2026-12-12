// Breakpoints staan als @custom-media in tokens.css, zodat ook media queries geen losse waarden bevatten.
module.exports = {
  plugins: [
    require('@csstools/postcss-global-data')({ files: ['src/styles/tokens.css'] }),
    require('postcss-custom-media')(),
  ],
};
