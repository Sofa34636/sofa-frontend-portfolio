import React from 'react';
import {S} from "./Menu_Styles";


const items = [
    {title: "Обучение", href: "training"}, {title: "Навыки", href: "languages"}, {
        title: "Проекты",
        href: "works"
    }, {title: "Контакты", href: "contacts"}];

export const Menu: React.FC = () => {
    return (
        <ul>
            {items.map((item, index) => {
                return (<S.MenuItem key={index}>
                        <S.NavLink
                            activeClass="active"
                            to={item.href}
                            smooth={true}
                            spy={true}
                        >
                            {item.title}
                            <S.Mask>
                                <span>{item.title}</span>
                            </S.Mask>
                            <S.Mask>
                                <span>{item.title}</span>
                            </S.Mask>
                        </S.NavLink>
                    </S.MenuItem>
                )
            })}
        </ul>
    );
};
