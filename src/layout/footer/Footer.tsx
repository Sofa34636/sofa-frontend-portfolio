import React from 'react';
import {Icon} from "../../components/icon";
import {Copyright, Subtitle} from "../../components/Text";
import {FlexWrapper} from "../../components/FlexWrapper";
import {Container} from "../../components/Container";
import {S} from "./Footer_Styles";
import mail from "../../assets/images/mail.png";

const SocialItemsData = [

    {
        iconId: "telegram",
        viewBox: "0 0 35 30",
        href: "https://t.me/Ssoonikkk"
    },
    {
        iconId: "github",
        viewBox: '0 0 32 32',
        href: "https://github.com/Sofa34636"
    },
    {
        iconId: "discord",
        viewBox: '0 0 32 32',
        href: "https://discord.com/users/slonik7143"
    },

]


export const Footer: React.FC = () => {
    return (
        <S.Footer id="contacts">
            <Container>
                <FlexWrapper justify={"space-between"} align={"center"}>
                    <FlexWrapper direction={"column"} gap={"20px"}>
                        <a href="mailto:www.sofalist21@gmail.com">

                            <img src={mail}/>
                            www.sofalist21@gmail.com
                        </a>

                        <p>front-end разработчик</p>
                    </FlexWrapper>
                    <S.BlocFooter>
                        <Subtitle>Медиа</Subtitle>
                        <S.SocialList>
                            {SocialItemsData.map((item, index) => {
                                return <S.SocialItem>
                                    <S.SocialLink>
                                        <Icon iconId={item.iconId} key={index} viewBox={item.viewBox} width={'40px'}

                                              height={'40px'}/>
                                    </S.SocialLink>
                                </S.SocialItem>
                            })}
                        </S.SocialList>
                    </S.BlocFooter>
                </FlexWrapper>
                <Copyright>© Copyright 2025. Made by Sofa</Copyright>
            </Container>
        </S.Footer>
    )
        ;
};

