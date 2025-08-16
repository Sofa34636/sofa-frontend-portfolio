import {Subtitle, Text} from "../../../components/Text";
import {S} from "../Skills_Styles";

type SkillPropsType = {
    imgIcon: string,
    title: string,
    text: string,
}

export const Skill = (props: SkillPropsType) => {
    return (
        <S.Skills>
            <img src={props.imgIcon} alt="skill" />
            <Subtitle>{props.title}</Subtitle>
            <Text>{props.text}</Text>
        </S.Skills>
    );
};


