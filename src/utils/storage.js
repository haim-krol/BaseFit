const KEY = 'beginner-home-fit-v1'

export function load(){
  try{ return JSON.parse(localStorage.getItem(KEY)) || {} }catch{ return {} }
}
export function save(obj){
  localStorage.setItem(KEY, JSON.stringify(obj || {}))
}

export function update(patch){
  const s = load()
  const next = {...s, ...patch}
  save(next)
  return next
}

export function reset(){
  localStorage.removeItem(KEY)
}
