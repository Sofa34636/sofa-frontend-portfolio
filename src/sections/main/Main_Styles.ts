import {theme} from "../../styles/Theme";
import styled from "styled-components";

const Main = styled.div`
    min-height: 100vh;
    display: flex;
    position: relative;
`
const SpanMain = styled.span`
    color: ${theme.colors.fontYellow};
    p{
        display: none;
    }
`
const BlocMain = styled.div`
    text-align: left;
`

const Photo = styled.img`
    height: 500px;
    width: auto;

    @media ${theme.media.mobile}{
    height: 400px;
    }
}
`
const PhotoWrapper = styled.div`
    position: relative;
    z-index: 0;
    margin-top: 65px;

    &::before {
        content: '';
        position: absolute;
        background-color: ${theme.colors.accentYellow };
        border: 5px solid ${theme.colors.accentYellow};
        width: 330px;
        height: 500px;
        top: -20px;
        left: 35px;
        z-index: -1;
        @media ${theme.media.mobile}{
            top: -20px;
            width: 260px;
            height: 390px;
        }
    }
`

export const S = {
    Main,
    SpanMain,
    BlocMain,
    Photo,
    PhotoWrapper
}