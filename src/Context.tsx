import { ReactElement, createContext, useContext } from 'react';

export type Theme = 'light' | 'dark';

// 1. Создаем контекст со значением по умолчанию 'light'
const ThemeContext = createContext<Theme>('light');

// 2. Провайдер
export function ThemeProvider(props: { theme: Theme; children: ReactElement }) {
    return (
        <ThemeContext.Provider value={props.theme}>
            {props.children}
        </ThemeContext.Provider>
    );
}

// 3. Хук для получения темы
export function useTheme(): Theme {
    const theme = useContext(ThemeContext);

    // Проверка нужна на случай, если хук используется вне провайдера
    // (хотя в простых задачах можно и без нее)
    if (theme === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return theme;
}
