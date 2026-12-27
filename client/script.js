const form = document.querySelector('#entry')
const search = document.querySelector('#search')
const list = document.querySelector('section')
const error = document.querySelector('[role=alert]')
const save = document.querySelector('#save')
const cancel = document.querySelector('#cancel')
let editing = null
let revision = 0

function reset() {
  editing = null
  form.reset()
  form.elements.date.value = new Date().toLocaleDateString('sv-SE')
  save.textContent = '+ Add workout'
  cancel.hidden = true
}

async function request(path, method = 'GET', data) {
  const response = await fetch('/api/workouts' + path, {
    method,
    headers: data ? {'Content-Type': 'application/json'} : {},
    body: JSON.stringify(data)
  })
  if (response.status === 204) return
  const result = await response.json().catch(() => null)
  if (!response.ok) throw new Error(result?.message || result?.error || response.statusText)
  return result
}

function row(item) {
  const article = document.createElement('article')
  function add(tag, text) {
    const el = document.createElement(tag)
    el.textContent = text
    article.append(el)
    return el
  }
  add('b', item.exercise)
  add('span', item.date)
  add('span', item.weight + ' kg')
  add('span', item.sets + ' sets × ' + item.reps)
  add('button', 'Edit').onclick = () => {
    editing = item.id
    for (const input of form.querySelectorAll('input')) input.value = item[input.name]
    save.textContent = 'Save changes'
    cancel.hidden = false
    form.elements.exercise.focus()
  }
  add('button', 'Delete').onclick = async () => {
    if (!confirm('Delete ' + item.exercise + '?')) return
    try {
      await request('/' + item.id, 'DELETE')
      if (editing === item.id) reset()
      await refresh()
    } catch (e) { error.textContent = e.message }
  }
  return article
}

async function refresh() {
  const current = ++revision
  error.textContent = ''
  try {
    const items = await request('?search=' + encodeURIComponent(search.value.trim()))
    if (current !== revision) return
    if (!Array.isArray(items)) throw new Error('Expected a workout list. Check the API connection.')
    list.replaceChildren(...items.map(row))
    if (!items.length) list.textContent = search.value ? 'No matches.' : 'Add your first workout above.'
  } catch (e) {
    if (current === revision) error.textContent = e.message
  }
}

form.onsubmit = async event => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  data.exercise = data.exercise.trim()
  for (const key of ['weight', 'sets', 'reps']) data[key] = Number(data[key])
  save.disabled = true
  try {
    if (editing === null) await request('', 'POST', data)
    else await request('/' + editing, 'PUT', data)
    reset()
    search.value = ''
    await refresh()
  } catch (e) { error.textContent = e.message }
  finally { save.disabled = false }
}
cancel.onclick = reset
search.oninput = refresh
reset()
refresh()
