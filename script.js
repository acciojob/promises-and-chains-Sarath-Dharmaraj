//your JS code here. If required.
const name = document.getElementById('name')
const age = document.getElementById('age')

const btn = document.getElementById('btn')

function newPromise(){
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if(age.value > 18){
				resolve(`Welcome, ${name.value}. You can vote`)
			} else{
				reject(`Oh sorry ${name.value}. You aren't old enough.`)
			}
		},4000)
	})
}

btn.addEventListener('click', () => {
	if (name.value === '' || age.value === ''){
		return alert('Please enter valid details.')
	}
	newPromise()
	.then((msg) => alert(msg))
	.catch((e) => alert(e))
})