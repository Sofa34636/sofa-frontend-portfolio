import styled from "styled-components";
import {theme} from "../../styles/Theme";
import {Subtitle, Text} from "../../components/Text";

const StyledSkills = styled.section`
position: relative;
`

const Skills = styled.div`
    width: 310px;
    padding: 30px 20px;
    background-color: ${theme.colors.fontWhite};
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    border: 1px solid black;

    ${Subtitle}{
        padding: 25px 0 5px 0;
        margin-bottom: 10px;
        border-bottom: 1px solid black;
        
    }
    ${Text}{
      
    }
`

export const S = {
    StyledSkills,
    Skills,
}