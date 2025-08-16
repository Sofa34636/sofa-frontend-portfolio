import React, {useState} from 'react';
import {Work} from "./work/Work";
import proj1 from "../../assets/images/proj1.png";
import proj2 from "../../assets/images/proj2.png";
import {FlexWrapper} from "../../components/FlexWrapper";
import {Container} from "../../components/Container";
import {BlockText} from "../../components/BlockText";
import {TabMenu, TabsStatusType} from "./TabMenu";
import {S} from "./Works_Styles";
import {motion} from "motion/react";
import {AnimatePresence} from "motion/react"

const tabsItems: Array<{ title: string, status: TabsStatusType }> = [
    {title: "All", status: "all"},
    {title: "Typescript", status: "typescript"},
    {title: "React", status: "react"},
    {title: "HTML", status: "HTML"},
];

const workData = [
    {
        src: proj1,
        languages: "HTML SCSS Python Flask",
        name: "ChertNodes",
        text: "Minecraft servers hosting",
        type: "typescript",
        id: 1,
    },
    {
        src: proj1,
        languages: "HTML SCSS Python Flask",
        name: "ChertNodes",
        text: "Minecraft servers hosting",
        type: "typescript",
        id: 1,
    },
    {
        src: proj1,
        languages: "HTML SCSS Python Flask",
        name: "ChertNodes",
        text: "Minecraft servers hosting",
        type: "react",
        id: 1,
    },
    {
        src: proj1,
        languages: "HTML SCSS Python Flask",
        name: "ChertNodes",
        text: "Minecraft servers hosting",
        type: "react",
        id: 1,
    },
    {
        src: proj2,
        languages: "Vue TS Less",
        name: "Portfolio",
        text: "You’re using it rn",
        type: "HTML",
        id: 1,
    },
]

export const Works: React.FC = () => {

    const [currentFilterStatus, setCurrentFilterStatus] = useState<TabsStatusType>("all");

    const filteredWorks = currentFilterStatus === "all"
        ? workData
        : workData.filter(work => work.type === currentFilterStatus);

    function changeFilterStatus(value: TabsStatusType) {
        setCurrentFilterStatus(value);
    }


    return (
        <S.Works id="works">
            <Container>
                <BlockText text={"Проекты"}></BlockText>
                <TabMenu
                    tabsItems={tabsItems}
                    changeFilterStatus={changeFilterStatus}
                    currentFilterStatus={currentFilterStatus}
                />
                <FlexWrapper wrap={"wrap"} justify={"space-around"} gap={"30px"}>
                    <AnimatePresence>
                        {filteredWorks.map((w) => {
                            return (
                                <motion.div style={{width: "330px",
                                    maxWidth: "550px",
                                    flexGrow: 1}}
                                    layout// для плавности и что бы при переключении все хорошо переставлялось
                                    initial={{opacity: 0}}
                                    animate={{opacity: 1}}
                                    exit={{opacity: 0}}
                                    key={w.id}
                                >

                                    <Work src={w.src} key={w.id}
                                          languages={w.languages} name={w.name}
                                          text={w.text}

                                    />
                                </motion.div>
                            )

                        })}
                    </AnimatePresence>
                </FlexWrapper>
            </Container>
        </S.Works>
    );
};

