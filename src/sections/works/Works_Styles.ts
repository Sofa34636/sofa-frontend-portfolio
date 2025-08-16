import styled, {css} from "styled-components";
import {Button} from "../../components/Button";
import {theme} from "../../styles/Theme";
import {Text} from "../../components/Text";

const Works = styled.section`
position: relative;
`
// Work

const ImgWrapper = styled.div`
    position: relative;

    ${Button} {
        opacity: 0;
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);

        &::before {
            width: 100%;
            height: 100%;
        }
    }

    &:before {
        content: '';
        left: 0;
        right: 0;
        top: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.1);
        backdrop-filter: blur(2px);
        opacity: 0;
        transition: ${theme.animations.transition};
        position: absolute;
    }

    &:hover {
        &:before {
            opacity: 1;
        }

        ${Button} {
            opacity: 1;
            transform: translate(-50%, -50%);
            transition: ${theme.animations.transition};

        }
    }

    @media ${theme.media.tablet} {

        &:before {
            opacity: 1;
        }

        ${Button} {
            opacity: 1;
        }
    }


`
const Img = styled.img`
    width: 100%;
    object-fit: cover; //содержимое заполняет контейнер, при этом сохраняя пропорции.
`
const Work = styled.div`
    //width: 330px;
    //max-width: 550px;
    //flex-grow: 1;
    background-color: ${theme.colors.fontWhite};
    border: 1px solid #000;

    @media ${theme.media.desktop} {
        max-width: 330px;
    }
`
const Description = styled.div`
    padding: 30px 20px;

    ${Text} {
        padding: 15px 0;
    }
`

// Tab Menu

const TabMenu = styled.nav`
    ul {
        display: flex;
        justify-content: space-between;
        max-width: 370px;
        width: 100%;
        margin: 0 auto 40px;
    }
`

const LinkItem = styled.nav`

`

const Link = styled.a<{active?:boolean}>`

    font-weight: 500;
    font-size: 16px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${theme.colors.fontBlack};
    padding-bottom: 3px;
    z-index: 0;

    position: relative;

    &:hover {
        &::before {
            height: 10px;
        }
    }

    &::before {
        content: "";
        display: inline-block;
        height: 0;
        background-color: ${theme.colors.accentViolet};
        bottom: 0;
        z-index: -1;

        position: absolute;
        left: -10px;
        right: -10px;
        transition: ${theme.animations.transition};

        ${props => props.active && css<{active?:boolean}>`
            height: 10px;
        `
    }
`;

export const S = {
    Works,
    ImgWrapper,
    Img,
    Work,
    Description,
    TabMenu,
    LinkItem,
    Link
}