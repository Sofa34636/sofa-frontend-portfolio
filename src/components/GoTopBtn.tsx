import {Icon} from "./icon.tsx";
import {theme} from "../styles/Theme.ts";
import styled from "styled-components";
import {animateScroll as scroll} from "react-scroll";
import {useEffect, useState} from "react";

export const GoTopBtn = () => {
    const [showBtn, setshowBtn] = useState(false);
    useEffect(() => {
        window.addEventListener('scroll', () => { // событие в окне
            if (window.scrollY > 200) { // если проскролили внизмна 200, то показываем кнопку
                setshowBtn(true);
            } else {
                setshowBtn(false);
            }
        })
    }, [])

    return (
        <>
            {showBtn && ( // если  showBtn = true то показываем кнопку
                <StaledGoTopBtn onClick={() => {
                    scroll.scrollToTop()
                }}> - {/*для скролла в самый верх можно повесить на лого*/}
                    <Icon iconId={"goBtn"}/>
                </StaledGoTopBtn>
            )}
        </>

    );
};

const StaledGoTopBtn = styled.button`
    background: ${theme.colors.accentYellow};
    padding: 8px;
    position: fixed;
    right: 30px;
    bottom: 30px;

`