import { Wrapper } from "@/shared/ui/Wrapper"
import { ScrollView, StyleSheet, View } from "react-native"
import { Text } from "react-native-paper"

const styles = StyleSheet.create({
    screen: {
        paddingTop: 30
    }
})

export const SettingsScreen = () => {
    return (
        <ScrollView>
            <View style={styles.screen}>
                <Wrapper>
                    <Text variant="displayMedium">Settings</Text>
                </Wrapper>
            </View>
        </ScrollView>
    )
}