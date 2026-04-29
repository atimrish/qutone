import { MaterialTopTabBarProps } from "@react-navigation/material-top-tabs";
import { ComponentProps, useEffect } from "react";
import { Dimensions, Pressable, StyleSheet, View } from "react-native";
import { useTheme } from "react-native-paper";
import Animated, { useSharedValue, withSpring } from 'react-native-reanimated';
import { TAB_BAR_BOTTOM_OFFSET, TAB_BAR_HEIGHT, TAB_BAR_HORIZONTAL_OFFSET } from "./config";
import { getTabLabel } from "./lib/getTabLabel";
import { TabIcon } from "./ui/TabIcon";

const { height, width } = Dimensions.get('window')

const TAB_BAR_WIDTH = width - (TAB_BAR_HORIZONTAL_OFFSET * 2) - 20

const styles = StyleSheet.create({
    rootContainer: {
        position: 'absolute',
        bottom: TAB_BAR_BOTTOM_OFFSET,
        left: TAB_BAR_HORIZONTAL_OFFSET,
        right: TAB_BAR_HORIZONTAL_OFFSET,
        top: height - TAB_BAR_HEIGHT - TAB_BAR_BOTTOM_OFFSET,
        borderRadius: TAB_BAR_HEIGHT,
        overflow: 'hidden',
        paddingHorizontal: 10
    },
    innerContainer: {
        flex: 1,
        flexDirection: 'row',
        position: 'relative'
    },
    tabButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    pill: {
        width: '33.33%',
        height: '76%',
        top: '12%',
        borderRadius: 30,
        position: 'absolute',
    },
    pillContainer: {
        width: '33.33%',
        height: '100%',
        position: 'absolute'
    }
})

export const FloatingTabs = ({ descriptors, navigation, state }: MaterialTopTabBarProps) => {
    const theme = useTheme()

    const routeMap: Record<string, ComponentProps<typeof TabIcon>['type']> = {
        'PlayerStack': 'music',
        'LibraryStack': 'playlist-music',
        'SettingsStack': 'cog'
    }

    const initialTranslateX = (TAB_BAR_WIDTH / 3) * state.index
    const pillTranslateX = useSharedValue(initialTranslateX)

    useEffect(() => {
        console.log('таб сменился', state.index);
        const valueToSet = (TAB_BAR_WIDTH / 3) * state.index
        pillTranslateX.value = withSpring(valueToSet)
    }, [state.index])

    return (
        <View style={[styles.rootContainer, { backgroundColor: theme.colors.elevation.level2 }]}>
            <View style={styles.innerContainer}>
                <Animated.View
                    style={[
                        styles.pill,
                        {
                            backgroundColor: theme.colors.secondaryContainer,
                            transform: [{ translateX: pillTranslateX }]
                        }
                    ]}
                />

                {state.routes.map((route, index) => {
                    const { options } = descriptors[route.key]
                    const label = getTabLabel(options, route)
                    const isFocused = state.index === index;
                    const icon = routeMap[route.name] ?? routeMap['PlayerStack']

                    const onPress = () => {
                        const event = navigation.emit({
                            type: 'tabPress',
                            target: route.key,
                            canPreventDefault: true,
                        });

                        if (!isFocused && !event.defaultPrevented) {
                            navigation.navigate(route.name);
                        }
                    };

                    return (
                        <Pressable
                            key={route.key}
                            style={({ pressed }) => [
                                styles.tabButton,
                                { opacity: pressed ? 0.7 : 1 }
                            ]}
                            onPress={onPress}
                        >
                            <TabIcon focused={isFocused} type={icon} />
                        </Pressable>
                    )
                })}
            </View>
        </View>
    )
}