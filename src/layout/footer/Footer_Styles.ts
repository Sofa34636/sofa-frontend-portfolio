import styled from "styled-components";
import {theme} from "../../styles/Theme";
import {Container} from "../../components/Container";
import {FlexWrapper} from "../../components/FlexWrapper";
import {Copyright, Subtitle} from "../../components/Text";

const Footer = styled.footer`
    margin: 40px 0;
    position: relative;

    a {
        color: ${theme.colors.fontBlack};
    }

    ${Container} > ${FlexWrapper} {
        @media ${theme.media.mobile} {
            justify-content: center;
            flex-direction: column;
            gap: 50px;
        }
    }

    ${Copyright} {
        margin-top: 50px;
    }
    img{
       width: 40px;
        height: auto;
        padding-right: 20px;
    }
`
const BlocFooter = styled.div`
    background-color: ${theme.colors.accentYellow};
    padding: 16px;
    color: ${theme.colors.fontWhite};
    text-align: center;

    ${Subtitle} {
        padding-bottom: 20px;

    }
`
const SocialList = styled.ul`
    display: flex;
    gap: 20px;

`
const SocialItem = styled.li`

`
const SocialLink = styled.a`
    color: ${theme.colors.fontWhite};
    cursor: pointer;

`



export const S ={
    Footer,
    BlocFooter,
    SocialList,
    SocialItem,
    SocialLink
}