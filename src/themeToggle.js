export function initializeTheme() {
    const savedTheme = localStorage.getItem('theme')

    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark')
    }
}


export function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme')

    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light')
        localStorage.setItem('theme', 'light')
    } else {
        document.documentElement.setAttribute('data-theme', 'dark')
        localStorage.setItem('theme', 'dark')
    }
}

export function getCurrentTheme() {
    return document.documentElement.getAttribute('data-theme') || 'light'
}