const path = require('path')

module.exports={
    mode:"development",
    entry : "./src/index.js",
    output : {
        path: path.resolve(__dirname  , 'dist'),
        filename: "output.js"
    },
    // loaders
    module:{
        rules:[
            {
                test:/\.css$/,
                use:[
                    'style-loader',
                    'css-loader',
                ]
            }
        ]
    },
//    we do not require devServer in prod
}