import {BlockText} from "../../components/BlockText";
import styled from "styled-components";
import {Container} from "../../components/Container";
import skill1 from "../../assets/images/skillImg/skill1.png";
import skill2 from "../../assets/images/skillImg/skill2.png";
import skill3 from "../../assets/images/skillImg/skill3.png";
import skill4 from "../../assets/images/skillImg/skill4.png";
import skill5 from "../../assets/images/skillImg/skill5.png";
import skill6 from "../../assets/images/skillImg/skill6.png";
import skill7 from "../../assets/images/skillImg/skill7.png";
import skill8 from "../../assets/images/skillImg/skill8.png";
import skill9 from "../../assets/images/skillImg/skill9.png";
import skill10 from "../../assets/images/skillImg/skill10.png";
import Tilt from 'react-parallax-tilt';

const ImgData = [skill1, skill2, skill3, skill4, skill5, skill6, skill7, skill8, skill9,skill10  ];
export const Languages = () => {
    return (
        <LanguagesSection id="languages">
            <Container>
                <BlockText text={"Навыки"}></BlockText>
                <GridSkills>
                    {ImgData.map((item: string, index: number) =>{
                        return  <Tilt  className="parallax-effect-img"
                                       tiltMaxAngleX={40}
                                       tiltMaxAngleY={40}
                                       perspective={800}
                                       transitionSpeed={1500}
                                       scale={1.1}
                                       gyroscope={true}> <img key={index} src={item} alt="skill"/>  </Tilt>
                    })}
                </GridSkills>
            </Container>
        </LanguagesSection>
    );
};

const LanguagesSection = styled.section`

`
const GridSkills = styled.section`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    grid-auto-rows: auto;
    gap: 50px;
    
    align-items: center;
    justify-items: center;
`

