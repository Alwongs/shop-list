module.exports = function(api) {
    api.cache(true);
    return {
        presets: ['babel-preset-expo'],
        plugins: [
            [
                'module-resolver',
                {
                    root: ['./src'], // Укажите корневую папку для абсолютного импорта
                    alias: {
                        '@assets': './src/assets',
                        '@screens': './src/screens',
                        '@components': './src/components',
                        '@stacks': './src/stacks',
                        '@services': './src/services',
                        '@contexts': './src/contexts',
                        '@hooks': './src/hooks'
                    },
                },
            ],
            // [
            //     "module:react-native-dotenv", 
            //     {
            //         moduleName: "@env",
            //         path: ".env",
            //     }                
            // ]
        ],
    };
};