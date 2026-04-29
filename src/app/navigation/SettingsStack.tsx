import { SettingsScreen } from "@/screens/settings/SettingsScreen";
import { createNativeStackNavigator, NativeStackNavigationProp } from "@react-navigation/native-stack";

export type SettingsStackParams = {
    Settings: undefined
}

export const SettingsStack = createNativeStackNavigator<SettingsStackParams>({
    initialRouteName: 'Settings',
    screens: {
        Settings: {
            screen: SettingsScreen,
            options: {
                headerShown: false
            }
        }
    }
})

export type SettingsStackNavigationProp = NativeStackNavigationProp<SettingsStackParams>