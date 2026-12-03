import React from "react";
import styled from "styled-components";

const Card = styled.div`
  min-width: 0;
  min-height: 132px;
  padding: 22px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 20px;
  display: flex;
  gap: 6px;
  position: relative;
  overflow: hidden;
  background:
    linear-gradient(145deg, rgba(255, 255, 255, 0.98), rgba(248, 250, 252, 0.92));
  box-shadow:
    0 18px 36px rgba(35, 55, 92, 0.09),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
  transition: transform 220ms ease, box-shadow 220ms ease;

  &::before {
    content: "";
    position: absolute;
    inset: 0 auto 0 0;
    width: 5px;
    background: ${({ accent }) => accent || "#3b82f6"};
  }

  &::after {
    content: "";
    position: absolute;
    width: 110px;
    height: 110px;
    right: -68px;
    bottom: -72px;
    border-radius: 50%;
    background: ${({ accent }) => accent || "#3b82f6"}18;
  }

  &:hover {
    transform: translateY(-5px);
    box-shadow:
      0 22px 44px rgba(35, 55, 92, 0.14),
      inset 0 1px 0 rgba(255, 255, 255, 0.9);
  }
`;
const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 600px) {
    gap: 6px;
  }
`;
const Title = styled.div`
  font-weight: 700;
  font-size: 13px;
  color: #64748b;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  @media (max-width: 600px) {
    font-size: 14px;
  }
`;
const Value = styled.div`
  font-weight: 800;
  font-size: 34px;
  line-height: 1;
  display: flex;
  align-items: end;
  gap: 8px;
  color: #172033;
  @media (max-width: 600px) {
    font-size: 22px;
  }
`;
const Unit = styled.div`
  font-size: 14px;
  margin-bottom: 8px;
`;
const Span = styled.div`
  margin: 0 0 2px auto;
  padding: 5px 7px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 11px;
  background: #ecfdf5;
  @media (max-width: 600px) {
    font-size: 12px;
  }

  ${({ positive, theme }) =>
    positive
      ? `
  color: ${theme.green};`
      : `
  color: ${theme.red};`}
`;
const Icon = styled.div`
  height: 48px;
  width: 48px;
  flex: 0 0 48px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  box-shadow: 0 10px 18px ${({ bg }) => bg || "rgba(59, 130, 246, 0.2)"};
  position: relative;
  z-index: 1;
  ${({ color, bg }) => `
  background: ${bg};
  color: ${color};
  `}
`;

const Desc = styled.div`
  font-size: 12px;
  color: #94a3b8;
  margin-top: auto;
  @media (max-width: 600px) {
    font-size: 12px;
  }
`;

const CountsCard = ({ item, data }) => {
  return (
    <Card accent={item.color}>
      <Left>
        <Title>{item.name}</Title>
        <Value>
          {data && typeof data[item.key] === "number"
            ? data[item.key].toFixed(2)
            : "--"}
          <Unit>{item.unit}</Unit>
          <Span positive>(+10%)</Span>
        </Value>
        <Desc>{item.desc}</Desc>
      </Left>
      <Icon color={item.color} bg={item.lightColor}>
        {item.icon}
      </Icon>
    </Card>
  );
};

export default CountsCard;
