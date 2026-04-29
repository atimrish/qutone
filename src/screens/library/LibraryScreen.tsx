import { Wrapper } from "@/shared/ui/Wrapper"
import { AudioItem } from "@/widgets/audio-item/AudioItem"
import { TAB_BAR_SAFE_OFFSET } from "@/widgets/floating-tabs/config"
import { FlatList, StyleSheet, View } from "react-native"
import { Searchbar, Text } from "react-native-paper"

const styles = StyleSheet.create({
    screen: {
        paddingTop: 30
    }
})

export const LibraryScreen = () => {

    const data = Array.from({ length: 20 }, () => 1)

    return (
        <View>
            <FlatList
                ListHeaderComponent={
                    <View style={styles.screen}>
                        <Wrapper>
                            <Text variant="displayMedium">Library</Text>
                            <Text variant="titleMedium">254 tracks</Text>
                            <Searchbar value="" style={{ marginVertical: 20 }} placeholder="Search music..." />
                            <Text variant="titleMedium" style={{ marginBottom: 20 }}>All</Text>
                        </Wrapper>
                    </View>
                }
                ListFooterComponent={<View style={{ height: TAB_BAR_SAFE_OFFSET }} />}
                data={data}
                renderItem={() => <AudioItem />}
            />
        </View>

    )
}