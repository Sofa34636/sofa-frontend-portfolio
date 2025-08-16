import React from 'react';
import {Skill} from "./skill/Skill";
import {Container} from "../../components/Container";
import {BlockText} from "../../components/BlockText";
import img1 from "../../assets/images/img1.png"
import img2 from "../../assets/images/img2.png"
import img3 from "../../assets/images/img3.png"
import img4 from "../../assets/images/img4.png"
import img5 from "../../assets/images/img5.png"
import img6 from "../../assets/images/img6.png"
import {GridWrapper} from "../../components/GridWrapper";
import {S} from "./Skills_Styles";
import {Fade} from "react-awesome-reveal";

const skillData = [
    {
        imgIcon: img1,
        title: "Терпение",
        text: "При отладке багов или работе с устаревшим кодом"
    },
    {
        imgIcon: img2,
        title: "Ответственность",
        text: "Довожу проекты до конца и соблюдаю дедлайны"
    },
    {
        imgIcon: img3,
        title: "Усидчивость",
        text: "Готова предлагать улучшения без внешних указаний"
    },
    {
        imgIcon: img4,
        title: "Желание учиться",
        text: "Изучаю новые фреймворки, успешно применила Next.js в личном проекте"
    },
    {
        imgIcon: img5,
        title: "Клиентоориентированность",
        text: "Учитываю потребности пользователей и бизнеса при разработке интерфейсов"
    },
    {
        imgIcon: img6,
        title: "Проактивность",
        text: "Умею сосредотачиваться на долгосрочных или сложных задачах"
    },

]

export const Skills: React.FC = () => {
    return (
        <S.StyledSkills>
            <Container>
                <BlockText text="Личные качества"></BlockText>
                <GridWrapper>
                    <Fade cascade={true} damping={0.4} triggerOnce={true}>
                        {skillData.map((skill, index) => (
                            <Skill imgIcon={skill.imgIcon} key={index}
                                   title={skill.title}
                                   text={skill.text}
                            />
                        ))}
                    </Fade>
                </GridWrapper>
            </Container>
        </S.StyledSkills>

    )
        ;
};


