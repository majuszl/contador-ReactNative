import {Button, Text, View, StyleSheet} from "react-native";
import {useState} from "react";
import Titulo from "./components/Titulo";

export default function App() {
    const [numero, setNumero] = useState(0);

    function adicionar() {
        setNumero(numero + 1);
    }

    function remover() {
        setNumero(numero - 1);
    -
    return (
        <View style={styles.container}>
            <Titulo valor={numero} texto={"TITULO AQUI"} />

            {/* BTN */}
            <Button title={"ADD"} onPress={adicionar} />
            <Button title={"REMOVER"} onPress={remover} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20
    }
})