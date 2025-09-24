const express = require('express')
const multer = require('multer')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()

app.use(cors())

const uploadDir = path.join(__dirname, 'uploads')

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    // 使用Buffer处理编码问题
    const originalnameBuffer = Buffer.from(file.originalname, 'latin1').toString('utf8')
    const basename = path.basename(originalnameBuffer, ext)

    const timestamp = Date.now()
    const filename = `${basename}_${timestamp}${ext}`
    cb(null, filename)
  },
})
const upload = multer({ storage: storage })

app.post('/upload', upload.single('file'), (req, res) => {
  res.send('File uploaded successfully')
})

app.listen(3000, () => {
  console.log('Server started on port 3000')
})
