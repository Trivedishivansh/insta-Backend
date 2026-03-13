const ImageKit = require('@imagekit/nodejs')

const imagekit = new ImageKit({
  privateKey: process.env.IMAGE_KIT
})

async function uploadimage(buffer){
  const result = await imagekit.files.upload({
    file:buffer.toString('base64'),
    fileName:Date.now() + ".jpg"
  })

  return result
}

module.exports = uploadimage