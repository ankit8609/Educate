const path = require('path')

module.exports={
    mode:"development",
    entry : "./src/index.js",
  
    // we donot require output in dev server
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
    devServer: {
        static: {
          directory: path.join(__dirname, 'dist'), // replaces contentBase
        },
        compress: true,
        port: 3500,
        open: true, // auto opens browser
        hot: true,  // HMR
      },
}