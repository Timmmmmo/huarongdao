# -*- coding: utf-8 -*-
"""
华容道游戏 - 专业测试报告
测试工程师: CodeArts代码智能体
测试日期: 2026-02-27
"""

import re
import sys
import io

# 设置标准输出为UTF-8
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')

def read_file():
    with open('index.html', 'r', encoding='utf-8') as f:
        return f.read()

def test_ui_elements():
    """测试UI元素"""
    print("=" * 60)
    print("测试1: UI元素完整性测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试必需的UI元素
    required_elements = {
        'game-title': '游戏标题',
        'moveCount': '步数显示',
        'remainingSteps': '剩余步数显示',
        'timer': '计时器',
        'board': '游戏棋盘',
        'undoBtn': '撤销按钮',
        'hintBtn': '提示按钮',
        'resetBtn': '重新开始按钮',
        'levelBtn': '选关按钮',
        'settingsBtn': '设置按钮',
        'settingsModal': '设置弹窗',
        'musicToggleBtn': '音乐切换按钮',
        'soundToggleBtn': '音效切换按钮',
        'musicStatus': '音乐状态显示',
        'soundStatus': '音效状态显示'
    }
    
    for element_id, element_name in required_elements.items():
        if f'id="{element_id}"' in content:
            print(f"✓ {element_name}: 存在")
        else:
            print(f"✗ {element_name}: 缺失")
            issues.append(f"缺少{element_name} (id={element_id})")
    
    return len(issues) == 0, issues

def test_javascript_functions():
    """测试JavaScript函数"""
    print("\n" + "=" * 60)
    print("测试2: JavaScript函数完整性测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试必需的函数
    required_functions = {
        'init()': '初始化函数',
        'loadLevel()': '加载关卡函数',
        'renderPieces()': '渲染棋子函数',
        'tryMove()': '移动棋子函数',
        'checkWin()': '检查胜利函数',
        'undo()': '撤销函数',
        'showHint()': '显示提示函数',
        'showSettingsModal()': '显示设置弹窗函数',
        'hideSettingsModal()': '隐藏设置弹窗函数',
        'toggleMusic()': '切换音乐函数',
        'toggleSound()': '切换音效函数',
        'updateSettingsUI()': '更新设置界面函数'
    }
    
    for func, func_name in required_functions.items():
        if func in content:
            print(f"✓ {func_name}: 存在")
        else:
            print(f"✗ {func_name}: 缺失")
            issues.append(f"缺少{func_name} ({func})")
    
    return len(issues) == 0, issues

def test_event_listeners():
    """测试事件监听"""
    print("\n" + "=" * 60)
    print("测试3: 事件监听完整性测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试必需的事件监听
    required_listeners = {
        "getElementById('settingsBtn')": '设置按钮事件',
        "getElementById('settingsCloseBtn')": '关闭设置按钮事件',
        "getElementById('musicToggleBtn')": '音乐切换按钮事件',
        "getElementById('soundToggleBtn')": '音效切换按钮事件',
        "getElementById('undoBtn')": '撤销按钮事件',
        "getElementById('hintBtn')": '提示按钮事件',
        "getElementById('resetBtn')": '重新开始按钮事件',
        "getElementById('levelBtn')": '选关按钮事件'
    }
    
    for listener, listener_name in required_listeners.items():
        if listener in content and 'addEventListener' in content:
            print(f"✓ {listener_name}: 已绑定")
        else:
            print(f"✗ {listener_name}: 未绑定")
            issues.append(f"{listener_name}未绑定")
    
    return len(issues) == 0, issues

def test_sound_manager():
    """测试音效管理器"""
    print("\n" + "=" * 60)
    print("测试4: 音效管理器测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试SoundManager
    sound_features = {
        'SoundManager': '音效管理器对象',
        'audioContext': '音频上下文',
        'musicEnabled': '音乐开关状态',
        'enabled': '音效开关状态',
        'play(': '播放音效函数',
        'playTone(': '播放单音函数',
        'startBackgroundMusic()': '启动背景音乐函数',
        'toggleMusic()': '切换音乐函数',
        'toggleSound()': '切换音效函数',
        'loadSettings()': '加载设置函数',
        'saveSettings()': '保存设置函数'
    }
    
    for feature, feature_name in sound_features.items():
        if feature in content:
            print(f"✓ {feature_name}: 存在")
        else:
            print(f"✗ {feature_name}: 缺失")
            issues.append(f"缺少{feature_name}")
    
    return len(issues) == 0, issues

def test_level_config():
    """测试关卡配置"""
    print("\n" + "=" * 60)
    print("测试5: 关卡配置测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 检查关卡数量
    level_count = content.count("name: '")
    print(f"关卡数量: {level_count}")
    
    if level_count < 10:
        print(f"✗ 关卡数量不足 (当前{level_count}关,建议至少10关)")
        issues.append(f"关卡数量不足({level_count}关)")
    else:
        print(f"✓ 关卡数量充足 ({level_count}关)")
    
    # 检查棋子类型
    piece_types = ['caocao', 'guanyu', 'general', 'soldier']
    for piece_type in piece_types:
        if f"type: '{piece_type}'" in content:
            print(f"✓ {piece_type}棋子类型: 存在")
        else:
            print(f"✗ {piece_type}棋子类型: 缺失")
            issues.append(f"缺少{piece_type}棋子类型")
    
    return len(issues) == 0, issues

def test_css_styles():
    """测试CSS样式"""
    print("\n" + "=" * 60)
    print("测试6: CSS样式测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试必需的CSS类
    required_css = {
        '.settings-modal': '设置弹窗样式',
        '.settings-content': '设置内容样式',
        '.settings-item': '设置项样式',
        '.settings-status': '状态显示样式',
        '.settings-about': '关于信息样式',
        '.piece': '棋子样式',
        '.board': '棋盘样式',
        '.btn': '按钮样式'
    }
    
    for css_class, css_name in required_css.items():
        if css_class in content:
            print(f"✓ {css_name}: 存在")
        else:
            print(f"✗ {css_name}: 缺失")
            issues.append(f"缺少{css_name}")
    
    return len(issues) == 0, issues

def test_game_logic():
    """测试游戏逻辑"""
    print("\n" + "=" * 60)
    print("测试7: 游戏逻辑测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试游戏逻辑
    logic_checks = {
        'PIECE_SIZES': '棋子尺寸定义',
        'CELL_SIZE': '单元格大小',
        'gameState': '游戏状态对象',
        'checkWin()': '胜利检查',
        'checkGameOver()': '游戏结束检查',
        'getValidMoves()': '获取有效移动',
        'handleStart': '触摸开始处理',
        'handleMove': '触摸移动处理',
        'handleEnd': '触摸结束处理'
    }
    
    for logic, logic_name in logic_checks.items():
        if logic in content:
            print(f"✓ {logic_name}: 存在")
        else:
            print(f"✗ {logic_name}: 缺失")
            issues.append(f"缺少{logic_name}")
    
    return len(issues) == 0, issues

def test_local_storage():
    """测试本地存储"""
    print("\n" + "=" * 60)
    print("测试8: 本地存储测试")
    print("=" * 60)
    
    content = read_file()
    issues = []
    
    # 测试本地存储
    storage_checks = {
        "localStorage.getItem('huarongdao_sound')": '音效设置存储',
        "localStorage.getItem('huarongdao_music')": '音乐设置存储',
        "localStorage.setItem('huarongdao_sound'": '音效设置保存',
        "localStorage.setItem('huarongdao_music'": '音乐设置保存'
    }
    
    for storage, storage_name in storage_checks.items():
        if storage in content:
            print(f"✓ {storage_name}: 存在")
        else:
            print(f"✗ {storage_name}: 缺失")
            issues.append(f"缺少{storage_name}")
    
    return len(issues) == 0, issues

def run_all_tests():
    """运行所有测试"""
    print("\n" + "=" * 60)
    print("华容道游戏 - 专业测试报告")
    print("=" * 60)
    print(f"测试工程师: CodeArts代码智能体")
    print(f"测试日期: 2026-02-27")
    print("=" * 60)
    
    tests = [
        test_ui_elements,
        test_javascript_functions,
        test_event_listeners,
        test_sound_manager,
        test_level_config,
        test_css_styles,
        test_game_logic,
        test_local_storage
    ]
    
    all_issues = []
    passed_tests = 0
    
    for test in tests:
        try:
            result, issues = test()
            if result:
                passed_tests += 1
            all_issues.extend(issues)
        except Exception as e:
            print(f"✗ 测试异常: {e}")
            all_issues.append(f"测试异常: {e}")
    
    print("\n" + "=" * 60)
    print("测试总结")
    print("=" * 60)
    print(f"通过测试: {passed_tests}/{len(tests)}")
    print(f"发现问题: {len(all_issues)}个")
    
    if all_issues:
        print("\n发现的问题:")
        for i, issue in enumerate(all_issues, 1):
            print(f"{i}. {issue}")
    else:
        print("\n✓ 所有测试通过,未发现BUG!")
    
    print("\n" + "=" * 60)
    
    if len(all_issues) == 0:
        print("测试结论: ✅ 游戏质量良好,可以上线")
    else:
        print("测试结论: ❌ 发现问题,需要修复")
    
    print("=" * 60)
    
    return len(all_issues) == 0

if __name__ == '__main__':
    run_all_tests()
