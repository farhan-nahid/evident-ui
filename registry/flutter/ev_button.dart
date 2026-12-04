import 'package:flutter/material.dart';
import '../../packages/tokens/dist/evident_tokens.dart';

enum EvButtonVariant { primary, secondary, outline, ghost, destructive }
enum EvButtonSize { sm, md, lg }

class EvButton extends StatelessWidget {
  final Widget child;
  final VoidCallback? onPressed;
  final EvButtonVariant variant;
  final EvButtonSize size;

  const EvButton({
    super.key,
    required this.child,
    this.onPressed,
    this.variant = EvButtonVariant.primary,
    this.size = EvButtonSize.md,
  });

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context).extension<EvidentTheme>() ?? EvidentTheme.light;

    Color bg;
    Color fg;
    BorderSide border = BorderSide.none;

    switch (variant) {
      case EvButtonVariant.primary:
        bg = theme.primary;
        fg = theme.primaryForeground;
        break;
      case EvButtonVariant.secondary:
        bg = theme.secondary;
        fg = theme.secondaryForeground;
        break;
      case EvButtonVariant.outline:
        bg = Colors.transparent;
        fg = theme.foreground;
        border = BorderSide(color: theme.border);
        break;
      case EvButtonVariant.ghost:
        bg = Colors.transparent;
        fg = theme.foreground;
        break;
      case EvButtonVariant.destructive:
        bg = theme.destructive;
        fg = theme.destructiveForeground;
        break;
    }

    final height = switch (size) {
      EvButtonSize.sm => 32.0,
      EvButtonSize.md => 36.0,
      EvButtonSize.lg => 40.0,
    };

    final hPad = switch (size) {
      EvButtonSize.sm => 12.0,
      EvButtonSize.md => 16.0,
      EvButtonSize.lg => 24.0,
    };

    return SizedBox(
      height: height,
      child: TextButton(
        onPressed: onPressed,
        style: TextButton.styleFrom(
          backgroundColor: bg,
          foregroundColor: fg,
          padding: EdgeInsets.symmetric(horizontal: hPad),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(EvidentRadius.md),
            side: border,
          ),
        ),
        child: child,
      ),
    );
  }
}
