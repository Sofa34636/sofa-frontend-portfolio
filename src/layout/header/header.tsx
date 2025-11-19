import {Icon} from "../../components/icon";
import {Container} from "../../components/Container";
import {FlexWrapper} from "../../components/FlexWrapper";

import {MobileMenu} from "./Menu/mobileMenu/MobileMenu";
import {S} from "./Header_Styles";
import React from "react";
import {DesktopMenu} from "./Menu/headerMenu/DesktopMenu";



export const Header: React.FC = () => {

    const [width, setWidth] = React.useState<number>(0);
    const breakpoint = 768;


    React.useEffect(() => {
        const handleWindowResize = () => setWidth(window.innerWidth);
        setWidth(window.innerWidth); // установить начальное значение

        window.addEventListener("resize", handleWindowResize);
        return () => window.removeEventListener("resize", handleWindowResize);
    }, []);


    return (
        <S.Header>
            <Container>
                <FlexWrapper justify="space-between" align={"center"}>
                    { width < breakpoint ? <MobileMenu/> : <DesktopMenu/>}

                    <S.Images>
                        <S.Link href="https://t.me/Ssoonikkk" >
                            <Icon iconId={'telegram'} width={'35'} height={'35'} viewBox={"0 0 35 30"}/>
                        </S.Link>
                        <S.Link href="https://github.com/Sofa34636">
                            <Icon iconId={'github'} width={'35'} height={'35'}/>
                        </S.Link>
                        <S.Link href="https://discord.com/users/slonik7143">
                            <Icon iconId={'discord'} width={'35'} height={'35'}/>
                        </S.Link>
                    </S.Images>
                </FlexWrapper>
            </Container>
        </S.Header>
    );
};


