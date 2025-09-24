const { ipcRenderer } = require('electron')
const uploadBtn = document.querySelector('#upload-button')
const fileInput = document.getElementById('file-input')
uploadBtn.addEventListener('click', () => {
  const file = fileInput.files[0]
  if (file) {
    const xhr = new XMLHttpRequest()
    const formData = new FormData()
    formData.append('file', file, file.name)
    xhr.open('POST', 'http://localhost:3000/upload', true)
    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable) {
        const percent = event.loaded / event.total
        ipcRenderer.send('update-progress', percent)
      }
    }
    xhr.onload = function () {
      if (xhr.status === 200) {
        alert('上传操作完毕')
        ipcRenderer.send('update-progress', -1)
      } else {
        console.error(xhr.status)
      }
    }
    xhr.send(formData)
  }
})
