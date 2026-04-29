import { PlayerScreen } from "@/screens/player/PlayerScreen";
import { ScreenHeader } from "@/widgets/screen-header/ScreenHeader";
import { createNativeStackNavigator, NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Appbar } from "react-native-paper";

export type PlayerStackParams = {
    Player: undefined
}

export const PlayerStack = createNativeStackNavigator<PlayerStackParams>({
    initialRouteName: 'Player',
    screens: {
        Player: {
            screen: PlayerScreen,
            options: {
                header: ({ navigation }) => (
                    <Appbar.Header mode="center-aligned" elevated>
                        {
                            navigation.canGoBack() &&
                            <Appbar.BackAction />
                        }
                        <Appbar.Content title="Now playing" />
                        <Appbar.Action icon="dots-horizontal" />
                    </Appbar.Header>
                )
            }
        }
    }
})
export type PlayerStackNavigationProp = NativeStackNavigationProp<PlayerStackParams>