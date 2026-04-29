import { FloatingTabs } from "@/widgets/floating-tabs/FloatingTabs";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { createStaticNavigation, NavigatorScreenParams } from "@react-navigation/native";
import { LibraryStack, LibraryStackParams } from "./LibraryStack";
import { PlayerStack, PlayerStackParams } from "./PlayerStack";
import { SettingsStack, SettingsStackParams } from "./SettingsStack";


export type RootTabsParams = {
    PlayerStack: NavigatorScreenParams<PlayerStackParams>,
    LibraryStack: NavigatorScreenParams<LibraryStackParams>,
    SettingsStack: NavigatorScreenParams<SettingsStackParams>
}

export const RootTabs = createMaterialTopTabNavigator<RootTabsParams>({
    initialRouteName: 'LibraryStack',
    tabBarPosition: 'bottom',
    screenOptions: {
        tabBarShowLabel: false
    },
    tabBar: (props) => <FloatingTabs {...props} />,
    screens: {
        PlayerStack: {
            screen: PlayerStack,
        },
        LibraryStack: {
            screen: LibraryStack,
        },
        SettingsStack: {
            screen: SettingsStack,
        }
    }
})

export const TabNavigation = createStaticNavigation(RootTabs)
export type RootTabsNavigationProp = BottomTabNavigationProp<RootTabsParams>