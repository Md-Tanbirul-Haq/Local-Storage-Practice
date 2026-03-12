

const Name = () => {
    const f_name = document.getElementById('f_name').value
    const l_name = document.getElementById('l_name').value
    const student = document.getElementById('student')
    const div = document.createElement('div')
    div.innerHTML = `<div>${f_name} ${l_name}</div>`
    student.appendChild(div)
}