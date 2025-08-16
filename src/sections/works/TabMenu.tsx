import {S} from "./Works_Styles";

export type TabsStatusType = "all" | "typescript" | "react" | "HTML";

type TabMenuPropsType = {
    tabsItems: Array<{title:string, status: TabsStatusType}>
    changeFilterStatus: (value:TabsStatusType) => void;
    currentFilterStatus: string;
}

export const TabMenu = (props: TabMenuPropsType) => {
    return (
        <S.TabMenu>
            <ul>
                {props.tabsItems.map((item, index: number) => {
                    return (<S.LinkItem key={index}>
                            <S.Link active={props.currentFilterStatus === item.status} as={"button"} onClick={()=>{props.changeFilterStatus(item.status)}}> {item.title}</S.Link>
                        </S.LinkItem>
                    )
                })}
            </ul>
        </S.TabMenu>
    );
};
