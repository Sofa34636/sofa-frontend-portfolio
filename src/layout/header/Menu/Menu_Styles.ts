import styled, {css} from "styled-components";
import {theme} from "../../../styles/Theme";
import {Link} from "react-scroll";

const Mask = styled.span`
    position: absolute;
    top: 0;
    left: 0;
    display: inline-block;
    height: 50%;
    overflow-y: hidden;
    color: ${theme.colors.fontWhite};
    transition: ${theme.animations.transition}; // Анимация!!!
    

    & + & {
        top: 50%;

        span {
            display: inline-block;
            transform: translateY(-50%);
        }
    }
`;

const MenuItem = styled.li`
    position: relative;
`

const NavLink = styled(Link)`
    font-weight: 500;
    font-size: 16px;
    text-align: center;
    color: transparent;

    &::before {
        content: '';
        display: inline-block;
        position: absolute;
        height: 3px;
        background: ${theme.colors.accentYellow};
        top: 50%;
        left: -10px;
        right: -10px;
        z-index: 1;
        transform: scale(0);
        transition: ${theme.animations.transition};  // Анимация!!!
    }

    &:hover, &.active { // &.active - если долистали до этого элемента, то в меню он будет в активном состоянии
        &::before {
            transform: scale(1);
        }

        ${Mask} {
            transform: skew(12deg) translateX(5px);
            color: ${theme.colors.fontWhite};

            & + ${Mask} {
                transform: skew(12deg) translateX(-5px);

            }
        }


    }
`


export const MobileMenu = styled.nav`

`
export const MobileMenuPopup = styled.div<{ isOpen: boolean }>`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
    background-color: ${theme.colors.fontBlack};
    display: flex;
    justify-content: center;
    align-items: center;
    transform: translateY(-100%);
    transition: 0.8s ease-in-out;
    
   
    ul {
        display: flex;
        gap: 10px;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        transition: 0.8s ease-in-out; // элементы хедара собираются и разезжаются при закрытии и открытии меню
        
    }

    ${(props) => props.isOpen && css<{ isOpen: boolean }>`
        transform: translateY(0);
   
        & ul{
            gap:60px;
        }
    `}
`
export const BurgerButton = styled.button<{ isOpen: boolean }>`
    position: fixed;
    top: -100px;
    left: 0;
    width: 120px;
    height: 200px;
    z-index: 1000;
    background-color: ${theme.colors.accentYellow};

    span {
        display: block;
        width: 36px;
        height: 2px;
        background-color: ${theme.colors.fontWhite};
        position: absolute;
        left: 40px;
        bottom: 50px;

        ${(props) => props.isOpen && css<{ isOpen: boolean }>`
            background-color: rgba(255, 255, 255, 0);
        `}
        &::before {
            content: '';
            display: block;
            width: 36px;
            height: 2px;
            left: 0;

            background-color: ${theme.colors.fontWhite};
            position: absolute;
            transform: translateY(-10px);

            ${(props) => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(45deg) translateY(0);

            `}
        }

        &::after {
            content: '';
            display: block;
            width: 24px;
            height: 2px;
            left: 0;
            background-color: ${theme.colors.fontWhite};
            position: absolute;
            transform: translateY(10px);

            ${(props) => props.isOpen && css<{ isOpen: boolean }>`
                transform: rotate(-45deg) translateY(0);
                width: 36px;
            `}
        }
    }
`

const DesktopMenu = styled.nav`
    ul {
        display: flex;
        gap: 70px;
        justify-content: center;
    }

`

export const S = {
    NavLink,
    Mask,
    MenuItem,
    MobileMenu,
    MobileMenuPopup,
    BurgerButton,
    DesktopMenu
}