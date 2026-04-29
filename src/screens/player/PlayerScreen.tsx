import { Slider } from "@/shared/ui/Slider"
import { Wrapper } from "@/shared/ui/Wrapper"
import { StyleSheet, View } from "react-native"
import { Icon, Surface, Text, useTheme } from "react-native-paper"

const styles = StyleSheet.create({
    cover: {
        width: '100%',
        aspectRatio: 1,
        marginVertical: 20,
        borderRadius: 15
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        marginVertical: 20
    },
    controlButton: {
        padding: 10,
        borderRadius: 10
    },
    timeMarkers: {
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
    }
})

export const PlayerScreen = () => {
    const theme = useTheme()

    return (
        <Wrapper>
            <View style={[styles.cover, { backgroundColor: theme.colors.primaryContainer }]} />

            <Text variant="headlineMedium" style={{ textAlign: 'center' }}>Title</Text>
            <Text variant="titleMedium" style={{ textAlign: 'center' }}>author</Text>

            <View style={{ marginVertical: 10 }}>
                <Slider />
            </View>

            <View style={styles.timeMarkers}>
                <Text>0:15</Text>
                <Text>3:54</Text>
            </View>

            <View style={styles.controls}>
                <Icon source="shuffle-variant" size={24} />

                <Surface style={styles.controlButton}>
                    <Icon source="skip-previous" size={36} />
                </Surface>

                <Surface style={styles.controlButton}>
                    <Icon source="play" size={48} />
                </Surface>

                <Surface style={styles.controlButton}>
                    <Icon source="skip-next" size={36} />
                </Surface>

                <Icon source="repeat" size={24} />
            </View>
        </Wrapper>
    )
}