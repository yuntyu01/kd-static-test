// 미니 SPA — history API 라우팅. 딥링크 새로고침이 이 페이지로 돌아오면 fallback 성공.
import './style.css'

const app = document.querySelector('#app')

function render() {
  const path = location.pathname
  app.innerHTML = `
    <main>
      <h1>KoDeploy Static Test</h1>
      <p>route: <code>${path}</code></p>
      <nav><a href="/" data-link>home</a><a href="/about" data-link>about</a><a href="/deep/link/test" data-link>deep</a></nav>
      <p class="ok">${path === '/' ? 'SPA 빌드 서빙 OK' : 'SPA fallback OK — 이 경로에서 새로고침해도 이 페이지가 보이면 성공'}</p>
    </main>
  `
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link]')
  if (!a) return
  e.preventDefault()
  history.pushState({}, '', a.getAttribute('href'))
  render()
})
window.addEventListener('popstate', render)
render()
