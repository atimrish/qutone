import { Pressable, StyleSheet, View } from "react-native"
import { Text, TouchableRipple, useTheme } from "react-native-paper"

const styles = StyleSheet.create({
    mainContainer: {
        paddingHorizontal: 20,
        paddingVertical: 20,
        flexDirection: 'row',
        gap: 20
    },
    cover: {
        width: 60,
        height: 60,
        borderRadius: 5
    }
})

export const AudioItem = () => {
    const theme = useTheme()

    return (
        <Pressable android_ripple={{ foreground: true, color: theme.colors.primaryContainer }}>
            <View style={[styles.mainContainer, { backgroundColor: theme.colors.surface }]}>
                <View style={[styles.cover, { backgroundColor: theme.colors.secondaryContainer }]} />

                <View>
                    <Text variant="titleMedium">Title</Text>
                    <Text variant="bodyMedium">Author</Text>
                </View>

                <Text style={{ marginLeft: 'auto', alignSelf: 'flex-end' }} variant="bodyMedium">4:33</Text>
            </View>
        </Pressable>
    )
}