import { NavigationRoute, ParamListBase } from "@react-navigation/native";
import { MaterialTopTabNavigationOptions } from "@react-navigation/material-top-tabs";

export const getTabLabel = (options: MaterialTopTabNavigationOptions, route: NavigationRoute<ParamListBase, string>) => {
    if (options.tabBarLabel && typeof options.tabBarLabel === 'string') {
        return options.tabBarLabel
    }

    if (options.title) {
        return options.title
    }

    return route.name
}