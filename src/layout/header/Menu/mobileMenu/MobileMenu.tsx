import React from 'react';
import {Menu} from "../Menu";
import {S} from "../Menu_Styles";

export const MobileMenu:React.FC = () => {

    const [menuIsOpen, setMenuIsOpen] = React.useState(false);
    const onBurgerBtnClick = () => {setMenuIsOpen(!menuIsOpen)}

    return (
        <S.MobileMenu>
            <S.BurgerButton isOpen={menuIsOpen} onClick={onBurgerBtnClick}>
                <span></span>
            </S.BurgerButton>
            <S.MobileMenuPopup isOpen={menuIsOpen} onClick={() => {
                setMenuIsOpen(false)
            }}>
                <Menu/>
            </S.MobileMenuPopup>
        </S.MobileMenu>
    );
};

