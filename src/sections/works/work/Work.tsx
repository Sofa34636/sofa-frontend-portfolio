import React from 'react';
import {Subtitle, Text} from "../../../components/Text";
import {Button, LinkButton} from "../../../components/Button";
import {FlexWrapper} from "../../../components/FlexWrapper";
import {S} from "../Works_Styles";

type WorkPropsType = {
    languages?: string,
    src?: string,
    name?: string,
    text?: string,
}

export const Work: React.FC<WorkPropsType> = (props: WorkPropsType) => {
    return (
        <S.Work>
            <S.ImgWrapper>

                <S.Img src={props.src} alt=""/>
                <Button>
                    Открыть сайт
                </Button>
            </S.ImgWrapper>
            {/*<Text>{props.languages}</Text>*/}
            <S.Description>
                <Subtitle size={"25px"}>{props.name}</Subtitle>
                <Text>{props.text}</Text>
                <FlexWrapper gap={"20px"}>
                    <LinkButton href='#'>gitHab</LinkButton>
                    <LinkButton href='#'>Сайт</LinkButton>
                </FlexWrapper>
            </S.Description>
        </S.Work>
    );
};

