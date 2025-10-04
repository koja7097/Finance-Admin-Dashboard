import {create} from 'zustand';

const useTheme = create((set)=> ({
    isDark: false,
    toggleTheme: () => set(state => {const next = !state.isDark;
        document.documentElement.classList.toggle('dark', next); return {isDark: next}
    })
}))

export default useTheme;