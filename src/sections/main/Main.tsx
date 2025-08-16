import MyPhoto from '../../assets/images/MyPhoto.png';
import {FlexWrapper} from "../../components/FlexWrapper";
import {Container} from "../../components/Container";
import {SectionText, Title} from "../../components/Text";
import {S} from "./Main_Styles";
import Typewriter from 'typewriter-effect';


export const Main = () => {
    return (
        <S.Main>
            <Container>
                <FlexWrapper justify={"space-around"} align={"center"} wrap={"wrap"}>

                    <S.BlocMain>
                        <Title weight="700" size="48px" Fmin={36} Fmax={50}>I am Sofa</Title>

                        <SectionText Fmin={24} Fmax={32}>
                            <S.SpanMain>
                                <p>Front-end</p>  {/* для сео */}
                                <Typewriter
                                    options={{
                                        strings: ['Front-end', 'React'],
                                        autoStart: true,
                                        loop: true,
                                        delay: 80
                                    }}
                                />
                            </S.SpanMain>

                            Developer</SectionText>
                    </S.BlocMain>
                    <S.PhotoWrapper>
                        <S.Photo src={MyPhoto} alt=''/>
                    </S.PhotoWrapper>
                </FlexWrapper>
            </Container>
        </S.Main>
    );
};
