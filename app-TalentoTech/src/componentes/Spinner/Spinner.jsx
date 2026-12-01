import styled, {keyframes} from "styled-components";

const Contenedor = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 30px;
`;

const Circulo = styled.div`
    width: 45px;
    height: 45px;
    border: 5px solid #e8d1a7;
    border-top: 5px solid #743014;
    border-radius: 50%;
    animation: girar 1s linear infinite;
`;

const girar = keyframes`
    from {
        transform: rotate(0dg);
    }
    to {
        transform: rotate(360dg);
    }
`;

export function Spinner () {
    return (
        <Contenedor>
            <Circulo/>
        </Contenedor>
    );
}