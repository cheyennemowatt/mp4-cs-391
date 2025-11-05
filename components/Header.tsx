"use client";
import Link from 'next/link';
import styled from "styled-components";

const HeaderBar = styled.header`
    width: 100vw;
    background-color: #0f766e; 
    color: #ffffff;
    padding: 3vw 4vw;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
`;

const Title = styled.h1`
    font-size: calc(2px + 5vw);
    text-align: center;
    font-weight: bold;
    margin: 0;
    
`;

const Nav = styled.nav`
    display: flex;
    color: #ffffff;
    gap: 4vw;
    margin-top: 2vw;
    justify-content: center;
    list-style: none;
`;
const NavList = styled.ul`
  
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  gap: 4vw;
  align-items: center;
  justify-content: center;
`;
const NavLink = styled(Link)`
    
    text-decoration: none;
    list-style: none;
    color: #ffffff;
    border: 3px blueviolet;
    
    font-size: calc(2px + 2vw);
`;
const NavItem = styled.li`
  border: 0.3vw solid #ffffff;   
  border-radius: 30%;           
  width: 10vw;                  
  height: 6vw;
  display: flex;
  align-items: center;
  justify-content: center;
`;
export default function Header(){

    return (
        <HeaderBar>
            <Title>Museum Gallery</Title>
            <Nav>
                <NavList>
                    <NavItem>
                        <NavLink href={"/"} >Gallery</NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink href={"/reviews"}> Reviews</NavLink>
                    </NavItem>
                </NavList>
            </Nav>
        </HeaderBar>
    );
}