import { useState } from 'react';
import { data, IItem } from './data'; // Убедитесь, что интерфейс IItem экспортируется из data
import { Theme, ThemeProvider, useTheme } from './Context'; // Путь к вашему контексту
import './styles.css';

export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light');
    }

    const className = `app app_${currentTheme}`;

    return (
        // Оборачиваем всё в провайдер и передаем ему тему
        <ThemeProvider theme={currentTheme}>
            <div className={className}>
                <button onClick={changeTheme}>Toggle theme</button>
                {/* Теперь List не требует проп theme! */}
                <List data={data} />
            </div>
        </ThemeProvider>
    );
}

// List больше не принимает theme
function List(props: { data: IItem[] }) {
    return (
        <div>
            {props.data.map((item) => (
                <ListItem
                    // theme={props.theme} <--- УДАЛЕНО
                    caption={item.name}
                    key={item.id}
                />
            ))}
        </div>
    );
}

// ListItem больше не принимает theme
function ListItem(props: { caption: string }) {
    // Получаем тему из контекста!
    const theme = useTheme();
    const className = `listItem listItem_${theme}`;

    return <div className={className}>{props.caption}</div>;
}
