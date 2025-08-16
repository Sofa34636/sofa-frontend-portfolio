import styled from "styled-components";

const Images = styled.div`
    display: flex;
    gap: 20px;
`
const Link = styled.a`
    cursor: pointer;
`;
const Header = styled.header`
    padding: 20px 0;
    background-color: black;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 1000;
`


export const S = {
    Header,
    Images,
    Link,
}

