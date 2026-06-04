import React from "react";
import constants from "expo-constants";
import { StyleSheet, Button, Text, Alert, View } from "react-native";

const styles = StyleSheet.create({
    container: { marginTop: constants.statusBarHeight, padding: 20 },
    flexgrow: { flexGrow: 1 },
    flexShrink: { flexShrink: 1 },
})

const Main = () => {
    return ( 
        <View style={styles.container}>
            <Text>Rate Repository Application</Text>
        </View>
     );
}

export default Main;