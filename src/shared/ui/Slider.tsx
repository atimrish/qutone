import { useEffect, useMemo, useRef } from "react"
import { PanResponder, StyleSheet, View } from "react-native"
import { useTheme } from "react-native-paper"
import Animated, { useSharedValue, withSpring } from "react-native-reanimated"

const styles = StyleSheet.create({
    mainContainer: {
        position: 'relative',
        height: 20,
        width: '100%',
        borderRadius: 10,
    },
    activeLine: {
        position: 'absolute',
        height: '100%',
        top: 0,
        left: 0,
        borderRadius: 10,
    },
    thumb: {
        position: 'absolute',
        width: 10,
        height: 40,
        left: -5,
        top: -10,
        borderWidth: 2,
        borderRadius: 10
    }
})

export const Slider = () => {
    const theme = useTheme()
    const offsetX = useSharedValue(0)
    const ref = useRef<View>(null)
    const widthRef = useRef(0)
    const offsetRef = useRef(0)

    useEffect(() => {
        widthRef.current = ref.current?.clientWidth || 0
        offsetRef.current = ref.current?.offsetLeft || 0
    }, [])

    const pan = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: (_, gs) => {
            const relativeX = Math.max(0, gs.x0 - offsetRef.current)
            const percent = Math.min(relativeX / widthRef.current, 1)
            offsetX.value = withSpring(widthRef.current * percent)
        },
        onPanResponderMove: (_, gs) => {
            const relativeX = Math.max(0, gs.moveX - offsetRef.current)
            const percent = Math.min(relativeX / widthRef.current, 1)
            offsetX.value = widthRef.current * percent
        },
        onPanResponderRelease: () => {

        }
    }), [])

    return (
        <View
            style={[styles.mainContainer, { backgroundColor: theme.colors.primaryContainer }]}
            ref={ref}
            {...pan.panHandlers}
        >
            <Animated.View
                style={[
                    styles.activeLine,
                    {
                        backgroundColor: theme.colors.primary,
                        width: offsetX
                    }
                ]}
            />
            <Animated.View
                style={[
                    styles.thumb,
                    {
                        backgroundColor: theme.colors.onSecondary,
                        borderColor: theme.colors.secondaryContainer,
                        transform: [{ translateX: offsetX }]
                    }
                ]} />
        </View>
    )
}