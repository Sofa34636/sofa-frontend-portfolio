import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import styled from "styled-components";
import "../styles/Slider.css"
import {Icon} from "./icon";

type SlidePropsType =
    {
        text: string,
        userName: string
    }


const SliderSlide = (props: SlidePropsType)=>{
    return (
        <Slide>
            <p>{props.text}</p>
            <p>@{props.userName}</p>
        </Slide>
    )
}

const items = [
    <SliderSlide text={"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim. Lorem ipsum dolor sit amet, consectetur adipisicing elit."}
                 userName={"ivan ivanow"}/>,
    <SliderSlide text={"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim. Lorem ipsum dolor sit amet, consectetur adipisicing elit."}
                 userName={"ivan ivanow"}/>,
    <SliderSlide text={"Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim. Lorem ipsum dolor sit amet, consectetur adipisicing elit."}
                 userName={"ivan ivanow"}/>
];

export const Slider = () => (
    <StyledSlider>
        <AliceCarousel
            mouseTracking // что бы вращать мышкой
            items={items}
            renderPrevButton={()=>{
                return <Icon iconId={"telegram"}/>
            }}
        />
    </StyledSlider>
);



const StyledSlider = styled.div`
    max-width: 500px;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
`
const Slide = styled.div`
    text-align: center;
`
